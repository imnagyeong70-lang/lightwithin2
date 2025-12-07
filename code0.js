gdjs._54364_51648Code = {};
gdjs._54364_51648Code.localVariables = [];
gdjs._54364_51648Code.idToCallbackMap = new Map();
gdjs._54364_51648Code.GDasdObjects1= [];
gdjs._54364_51648Code.GDasdObjects2= [];
gdjs._54364_51648Code.GDasObjects1= [];
gdjs._54364_51648Code.GDasObjects2= [];
gdjs._54364_51648Code.GDasdfObjects1= [];
gdjs._54364_51648Code.GDasdfObjects2= [];
gdjs._54364_51648Code.GDasdfgObjects1= [];
gdjs._54364_51648Code.GDasdfgObjects2= [];
gdjs._54364_51648Code.GDsadObjects1= [];
gdjs._54364_51648Code.GDsadObjects2= [];
gdjs._54364_51648Code.GDdsaObjects1= [];
gdjs._54364_51648Code.GDdsaObjects2= [];
gdjs._54364_51648Code.GDsaObjects1= [];
gdjs._54364_51648Code.GDsaObjects2= [];
gdjs._54364_51648Code.GDaObjects1= [];
gdjs._54364_51648Code.GDaObjects2= [];
gdjs._54364_51648Code.GDdfsObjects1= [];
gdjs._54364_51648Code.GDdfsObjects2= [];
gdjs._54364_51648Code.GDdfggObjects1= [];
gdjs._54364_51648Code.GDdfggObjects2= [];
gdjs._54364_51648Code.GDafdsObjects1= [];
gdjs._54364_51648Code.GDafdsObjects2= [];
gdjs._54364_51648Code.GDsdfObjects1= [];
gdjs._54364_51648Code.GDsdfObjects2= [];


gdjs._54364_51648Code.mapOfGDgdjs_9546_959554364_959551648Code_9546GDasdObjects1Objects = Hashtable.newFrom({"asd": gdjs._54364_51648Code.GDasdObjects1});
gdjs._54364_51648Code.mapOfGDgdjs_9546_959554364_959551648Code_9546GDasdObjects1Objects = Hashtable.newFrom({"asd": gdjs._54364_51648Code.GDasdObjects1});
gdjs._54364_51648Code.mapOfGDgdjs_9546_959554364_959551648Code_9546GDsaObjects1Objects = Hashtable.newFrom({"sa": gdjs._54364_51648Code.GDsaObjects1});
gdjs._54364_51648Code.mapOfGDgdjs_9546_959554364_959551648Code_9546GDsaObjects1Objects = Hashtable.newFrom({"sa": gdjs._54364_51648Code.GDsaObjects1});
gdjs._54364_51648Code.eventsList0 = function(runtimeScene) {

{


let isConditionTrue_0 = false;
{
gdjs.copyArray(runtimeScene.getObjects("dsa"), gdjs._54364_51648Code.GDdsaObjects1);
{for(var i = 0, len = gdjs._54364_51648Code.GDdsaObjects1.length ;i < len;++i) {
    gdjs._54364_51648Code.GDdsaObjects1[i].setPosition(gdjs.evtTools.input.getCursorX(runtimeScene, "", 0),gdjs.evtTools.input.getCursorY(runtimeScene, "", 0));
}
}
}

}


{

gdjs.copyArray(runtimeScene.getObjects("asd"), gdjs._54364_51648Code.GDasdObjects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.input.cursorOnObject(gdjs._54364_51648Code.mapOfGDgdjs_9546_959554364_959551648Code_9546GDasdObjects1Objects, runtimeScene, true, false);
if (isConditionTrue_0) {
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.input.isMouseButtonPressed(runtimeScene, "Left");
if (isConditionTrue_0) {
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.input.cursorOnObject(gdjs._54364_51648Code.mapOfGDgdjs_9546_959554364_959551648Code_9546GDasdObjects1Objects, runtimeScene, true, false);
}
}
if (isConditionTrue_0) {
{gdjs.evtTools.runtimeScene.replaceScene(runtimeScene, "Untitled scene1", false);
}
{gdjs.evtTools.runtimeScene.replaceScene(runtimeScene, "Untitled scene1", false);
}
}

}


{

gdjs.copyArray(runtimeScene.getObjects("sa"), gdjs._54364_51648Code.GDsaObjects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.input.cursorOnObject(gdjs._54364_51648Code.mapOfGDgdjs_9546_959554364_959551648Code_9546GDsaObjects1Objects, runtimeScene, true, false);
if (isConditionTrue_0) {
/* Reuse gdjs._54364_51648Code.GDsaObjects1 */
{for(var i = 0, len = gdjs._54364_51648Code.GDsaObjects1.length ;i < len;++i) {
    gdjs._54364_51648Code.GDsaObjects1[i].setColor("");
}
}
}

}


{

gdjs.copyArray(runtimeScene.getObjects("sa"), gdjs._54364_51648Code.GDsaObjects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.input.cursorOnObject(gdjs._54364_51648Code.mapOfGDgdjs_9546_959554364_959551648Code_9546GDsaObjects1Objects, runtimeScene, true, true);
if (isConditionTrue_0) {
/* Reuse gdjs._54364_51648Code.GDsaObjects1 */
{for(var i = 0, len = gdjs._54364_51648Code.GDsaObjects1.length ;i < len;++i) {
    gdjs._54364_51648Code.GDsaObjects1[i].setColor("196;233;158");
}
}
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.runtimeScene.sceneJustBegins(runtimeScene);
if (isConditionTrue_0) {
{gdjs.evtTools.sound.playSound(runtimeScene, "표지음악.mp3", false, 100, 1);
}
}

}


};

gdjs._54364_51648Code.func = function(runtimeScene) {
runtimeScene.getOnceTriggers().startNewFrame();

gdjs._54364_51648Code.GDasdObjects1.length = 0;
gdjs._54364_51648Code.GDasdObjects2.length = 0;
gdjs._54364_51648Code.GDasObjects1.length = 0;
gdjs._54364_51648Code.GDasObjects2.length = 0;
gdjs._54364_51648Code.GDasdfObjects1.length = 0;
gdjs._54364_51648Code.GDasdfObjects2.length = 0;
gdjs._54364_51648Code.GDasdfgObjects1.length = 0;
gdjs._54364_51648Code.GDasdfgObjects2.length = 0;
gdjs._54364_51648Code.GDsadObjects1.length = 0;
gdjs._54364_51648Code.GDsadObjects2.length = 0;
gdjs._54364_51648Code.GDdsaObjects1.length = 0;
gdjs._54364_51648Code.GDdsaObjects2.length = 0;
gdjs._54364_51648Code.GDsaObjects1.length = 0;
gdjs._54364_51648Code.GDsaObjects2.length = 0;
gdjs._54364_51648Code.GDaObjects1.length = 0;
gdjs._54364_51648Code.GDaObjects2.length = 0;
gdjs._54364_51648Code.GDdfsObjects1.length = 0;
gdjs._54364_51648Code.GDdfsObjects2.length = 0;
gdjs._54364_51648Code.GDdfggObjects1.length = 0;
gdjs._54364_51648Code.GDdfggObjects2.length = 0;
gdjs._54364_51648Code.GDafdsObjects1.length = 0;
gdjs._54364_51648Code.GDafdsObjects2.length = 0;
gdjs._54364_51648Code.GDsdfObjects1.length = 0;
gdjs._54364_51648Code.GDsdfObjects2.length = 0;

gdjs._54364_51648Code.eventsList0(runtimeScene);
gdjs._54364_51648Code.GDasdObjects1.length = 0;
gdjs._54364_51648Code.GDasdObjects2.length = 0;
gdjs._54364_51648Code.GDasObjects1.length = 0;
gdjs._54364_51648Code.GDasObjects2.length = 0;
gdjs._54364_51648Code.GDasdfObjects1.length = 0;
gdjs._54364_51648Code.GDasdfObjects2.length = 0;
gdjs._54364_51648Code.GDasdfgObjects1.length = 0;
gdjs._54364_51648Code.GDasdfgObjects2.length = 0;
gdjs._54364_51648Code.GDsadObjects1.length = 0;
gdjs._54364_51648Code.GDsadObjects2.length = 0;
gdjs._54364_51648Code.GDdsaObjects1.length = 0;
gdjs._54364_51648Code.GDdsaObjects2.length = 0;
gdjs._54364_51648Code.GDsaObjects1.length = 0;
gdjs._54364_51648Code.GDsaObjects2.length = 0;
gdjs._54364_51648Code.GDaObjects1.length = 0;
gdjs._54364_51648Code.GDaObjects2.length = 0;
gdjs._54364_51648Code.GDdfsObjects1.length = 0;
gdjs._54364_51648Code.GDdfsObjects2.length = 0;
gdjs._54364_51648Code.GDdfggObjects1.length = 0;
gdjs._54364_51648Code.GDdfggObjects2.length = 0;
gdjs._54364_51648Code.GDafdsObjects1.length = 0;
gdjs._54364_51648Code.GDafdsObjects2.length = 0;
gdjs._54364_51648Code.GDsdfObjects1.length = 0;
gdjs._54364_51648Code.GDsdfObjects2.length = 0;


return;

}

gdjs['_54364_51648Code'] = gdjs._54364_51648Code;
