gdjs.Untitled_32scene4Code = {};
gdjs.Untitled_32scene4Code.localVariables = [];
gdjs.Untitled_32scene4Code.idToCallbackMap = new Map();
gdjs.Untitled_32scene4Code.GDenfnakObjects1= [];
gdjs.Untitled_32scene4Code.GDenfnakObjects2= [];
gdjs.Untitled_32scene4Code.GDenfngbObjects1= [];
gdjs.Untitled_32scene4Code.GDenfngbObjects2= [];
gdjs.Untitled_32scene4Code.GDtnvdmlObjects1= [];
gdjs.Untitled_32scene4Code.GDtnvdmlObjects2= [];
gdjs.Untitled_32scene4Code.GDthsuuObjects1= [];
gdjs.Untitled_32scene4Code.GDthsuuObjects2= [];


gdjs.Untitled_32scene4Code.eventsList0 = function(runtimeScene) {

{


let isConditionTrue_0 = false;
{
gdjs.copyArray(runtimeScene.getObjects("thsuu"), gdjs.Untitled_32scene4Code.GDthsuuObjects1);
{for(var i = 0, len = gdjs.Untitled_32scene4Code.GDthsuuObjects1.length ;i < len;++i) {
    gdjs.Untitled_32scene4Code.GDthsuuObjects1[i].setPosition(gdjs.evtTools.input.getCursorX(runtimeScene, "", 0),gdjs.evtTools.input.getCursorY(runtimeScene, "", 0));
}
}
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.runtimeScene.sceneJustBegins(runtimeScene);
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("enfnak"), gdjs.Untitled_32scene4Code.GDenfnakObjects1);
gdjs.copyArray(runtimeScene.getObjects("enfngb"), gdjs.Untitled_32scene4Code.GDenfngbObjects1);
{for(var i = 0, len = gdjs.Untitled_32scene4Code.GDenfngbObjects1.length ;i < len;++i) {
    gdjs.Untitled_32scene4Code.GDenfngbObjects1[i].hide();
}
}
{for(var i = 0, len = gdjs.Untitled_32scene4Code.GDenfnakObjects1.length ;i < len;++i) {
    gdjs.Untitled_32scene4Code.GDenfnakObjects1[i].getBehavior("Tween").addObjectOpacityTween2("", 0, "swingFromTo", 12, false);
}
}
}

}


{

gdjs.copyArray(runtimeScene.getObjects("enfnak"), gdjs.Untitled_32scene4Code.GDenfnakObjects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.Untitled_32scene4Code.GDenfnakObjects1.length;i<l;++i) {
    if ( gdjs.Untitled_32scene4Code.GDenfnakObjects1[i].getBehavior("Opacity").getOpacity() < 200 ) {
        isConditionTrue_0 = true;
        gdjs.Untitled_32scene4Code.GDenfnakObjects1[k] = gdjs.Untitled_32scene4Code.GDenfnakObjects1[i];
        ++k;
    }
}
gdjs.Untitled_32scene4Code.GDenfnakObjects1.length = k;
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("enfngb"), gdjs.Untitled_32scene4Code.GDenfngbObjects1);
{for(var i = 0, len = gdjs.Untitled_32scene4Code.GDenfngbObjects1.length ;i < len;++i) {
    gdjs.Untitled_32scene4Code.GDenfngbObjects1[i].hide(false);
}
}
{for(var i = 0, len = gdjs.Untitled_32scene4Code.GDenfngbObjects1.length ;i < len;++i) {
    gdjs.Untitled_32scene4Code.GDenfngbObjects1[i].getBehavior("Tween").addObjectOpacityTween2("", 0, "linear", 7, false);
}
}
}

}


{

gdjs.copyArray(runtimeScene.getObjects("enfngb"), gdjs.Untitled_32scene4Code.GDenfngbObjects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.Untitled_32scene4Code.GDenfngbObjects1.length;i<l;++i) {
    if ( gdjs.Untitled_32scene4Code.GDenfngbObjects1[i].getBehavior("Opacity").getOpacity() < 120 ) {
        isConditionTrue_0 = true;
        gdjs.Untitled_32scene4Code.GDenfngbObjects1[k] = gdjs.Untitled_32scene4Code.GDenfngbObjects1[i];
        ++k;
    }
}
gdjs.Untitled_32scene4Code.GDenfngbObjects1.length = k;
if (isConditionTrue_0) {
{gdjs.evtTools.runtimeScene.replaceScene(runtimeScene, "Untitled scene5", false);
}
}

}


};

gdjs.Untitled_32scene4Code.func = function(runtimeScene) {
runtimeScene.getOnceTriggers().startNewFrame();

gdjs.Untitled_32scene4Code.GDenfnakObjects1.length = 0;
gdjs.Untitled_32scene4Code.GDenfnakObjects2.length = 0;
gdjs.Untitled_32scene4Code.GDenfngbObjects1.length = 0;
gdjs.Untitled_32scene4Code.GDenfngbObjects2.length = 0;
gdjs.Untitled_32scene4Code.GDtnvdmlObjects1.length = 0;
gdjs.Untitled_32scene4Code.GDtnvdmlObjects2.length = 0;
gdjs.Untitled_32scene4Code.GDthsuuObjects1.length = 0;
gdjs.Untitled_32scene4Code.GDthsuuObjects2.length = 0;

gdjs.Untitled_32scene4Code.eventsList0(runtimeScene);
gdjs.Untitled_32scene4Code.GDenfnakObjects1.length = 0;
gdjs.Untitled_32scene4Code.GDenfnakObjects2.length = 0;
gdjs.Untitled_32scene4Code.GDenfngbObjects1.length = 0;
gdjs.Untitled_32scene4Code.GDenfngbObjects2.length = 0;
gdjs.Untitled_32scene4Code.GDtnvdmlObjects1.length = 0;
gdjs.Untitled_32scene4Code.GDtnvdmlObjects2.length = 0;
gdjs.Untitled_32scene4Code.GDthsuuObjects1.length = 0;
gdjs.Untitled_32scene4Code.GDthsuuObjects2.length = 0;


return;

}

gdjs['Untitled_32scene4Code'] = gdjs.Untitled_32scene4Code;
